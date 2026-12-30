/* Machine list on facilities.html.
   TO ADD A REAL PHOTO: save it in this folder and put its file name in that machine's
   photo field, e.g. photo: 'vmc-cosmos.jpg'. It replaces the drawing. */
(function () {
  var NAVY = '#041638', BLUE = '#0066B3', CYAN = '#009FE3',
      BODY = '#FFFFFF', SHADE = '#D5DEE9', MID = '#9AABC0', DARK = '#3D506E';

  function r(x, y, w, h, fill, rx) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx || 0) + '" fill="' + fill + '" stroke="' + NAVY + '" stroke-width="1.6"/>';
  }
  function c(x, y, radius, fill) {
    return '<circle cx="' + x + '" cy="' + y + '" r="' + radius + '" fill="' + fill + '" stroke="' + NAVY + '" stroke-width="1.6"/>';
  }
  function p(d, fill, stroke, width) {
    return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || NAVY) + '" stroke-width="' + (width || 1.6) + '" stroke-linejoin="round" stroke-linecap="round"/>';
  }
  function floor() { return '<ellipse cx="160" cy="184" rx="138" ry="7" fill="' + NAVY + '" opacity="0.12"/>'; }

  /* Enclosed vertical machining centre */
  function vmc(rotary) {
    return floor() +
      r(48, 28, 184, 148, BODY, 6) + r(48, 28, 184, 22, NAVY, 4) + r(58, 36, 58, 6, CYAN) +
      r(62, 60, 138, 80, DARK, 3) +
      r(116, 60, 30, 26, SHADE) + r(124, 86, 14, 14, MID) + p('M131 100V112', null, BODY, 3) +
      r(82, 120, 100, 9, SHADE) + r(96, 129, 72, 8, MID) +
      (rotary ? c(160, 110, 10, CYAN) + c(160, 110, 3, NAVY) : r(116, 112, 30, 8, CYAN)) +
      p('M131 60V140', null, MID) + p('M122 100v22M140 100v22', null, BODY, 2.4) +
      r(48, 148, 184, 28, SHADE) + p('M64 162h50M64 168h34', null, MID, 2) +
      p('M232 62h14') +
      r(246, 48, 42, 78, BODY, 4) + r(252, 55, 30, 26, BLUE, 2) +
      c(258, 92, 3, MID) + c(268, 92, 3, MID) + c(278, 92, 3, MID) +
      c(258, 103, 3, MID) + c(268, 103, 3, MID) + c(278, 103, 3, '#047857') +
      c(268, 116, 5, '#C0392B');
  }

  /* Large bed (gantry type) machining centre */
  function vmcLong() {
    return floor() +
      r(16, 140, 288, 36, BODY, 4) + r(16, 164, 288, 12, SHADE) +
      r(28, 128, 264, 12, MID) + p('M52 128v12M84 128v12M116 128v12M148 128v12M180 128v12M212 128v12M244 128v12M276 128v12') +
      r(96, 112, 116, 16, CYAN, 2) +
      r(52, 36, 26, 92, SHADE) + r(230, 36, 26, 92, SHADE) +
      r(46, 26, 216, 28, NAVY, 4) + r(58, 37, 66, 6, CYAN) +
      r(136, 46, 40, 40, BODY, 3) + r(147, 86, 18, 14, MID) + p('M156 100V112', null, NAVY, 3) +
      r(266, 66, 36, 56, BODY, 3) + r(271, 72, 26, 20, BLUE) + c(278, 106, 3, '#047857') + c(290, 106, 3, '#C0392B');
  }

  /* Enclosed CNC turning centre */
  function cnc() {
    return floor() +
      p('M24 176V62L44 36H276L296 62V176Z', BODY) +
      p('M44 36H276L296 62H24Z', NAVY) + r(52, 46, 62, 6, CYAN) +
      r(44, 72, 186, 68, DARK, 3) +
      r(52, 82, 44, 46, SHADE, 3) + r(96, 90, 12, 30, MID) +
      r(108, 99, 62, 12, CYAN) + p('M170 105h18', null, BODY, 3) +
      r(188, 94, 16, 22, MID) +
      p('M134 78h38l-10 14h-18Z', SHADE) + p('M148 92l5 7 5-7', BODY) +
      p('M137 72v68', null, MID) +
      r(242, 72, 40, 68, SHADE, 3) + r(247, 78, 30, 24, BLUE) +
      c(253, 113, 3, BODY) + c(263, 113, 3, BODY) + c(273, 113, 3, BODY) + c(263, 128, 6, '#C0392B') +
      r(24, 150, 272, 26, SHADE) + p('M42 163h70', null, MID, 2);
  }

  /* Centre lathe */
  function lathe() {
    return floor() +
      r(34, 120, 46, 56, SHADE, 2) + r(240, 120, 46, 56, SHADE, 2) +
      r(24, 104, 274, 18, MID, 2) + p('M80 112h160') +
      r(24, 48, 76, 56, BODY, 5) + r(32, 56, 60, 8, NAVY) + c(46, 80, 8, SHADE) + c(72, 80, 8, SHADE) + p('M46 80l5-5M72 80l-5-5') +
      r(100, 62, 16, 36, MID, 2) + p('M108 62v36') +
      r(116, 74, 132, 12, CYAN) + p('M248 74l8 6-8 6', SHADE) +
      r(256, 66, 30, 38, BODY, 4) + r(286, 74, 12, 12, SHADE) + c(304, 80, 9, BODY) +
      r(156, 96, 44, 8, SHADE) + r(166, 88, 22, 8, DARK) + p('M172 88l6-4 6 4', NAVY) +
      r(146, 104, 62, 34, BODY, 3) + c(168, 130, 12, BODY) + p('M168 118v24M156 130h24') +
      r(80, 148, 160, 6, BLUE);
  }

  /* Radial arm drill */
  function radial() {
    return floor() +
      r(46, 160, 224, 16, MID, 3) + r(150, 120, 100, 40, SHADE, 2) + p('M170 126h60M170 134h60', null, MID, 2) +
      r(72, 34, 30, 126, BODY, 4) + r(78, 24, 18, 12, NAVY, 2) +
      p('M102 56H258V82L102 100Z', BODY) + p('M102 68H258', null, BLUE, 4) +
      r(186, 46, 52, 56, NAVY, 4) + r(194, 54, 36, 8, CYAN) + c(212, 82, 9, BODY) + p('M212 82l18 14M212 82l-20 12') +
      r(204, 102, 16, 12, MID) + p('M212 114V136', null, NAVY, 4) + r(184, 136, 56, 8, CYAN);
  }

  /* Pillar drill */
  function pillar() {
    return floor() +
      r(100, 164, 120, 14, MID, 3) + r(148, 40, 22, 124, SHADE, 3) +
      p('M112 26h100a10 10 0 0 1 10 10v30H112Z', BODY) + r(122, 34, 56, 7, CYAN) +
      r(174, 66, 26, 20, NAVY) + r(182, 86, 10, 14, MID) + p('M187 100v22', null, NAVY, 3.5) +
      r(128, 126, 104, 10, BLUE, 2) + r(146, 136, 26, 10, DARK) +
      c(222, 52, 7, SHADE) + p('M222 52l26-12M222 52l24 18M222 52v30') + c(248, 40, 4, NAVY) + c(246, 70, 4, NAVY) + c(222, 82, 4, NAVY) +
      r(94, 34, 18, 26, DARK, 3);
  }

  /* Tapping machine */
  function tapping() {
    return floor() +
      r(56, 132, 208, 14, MID, 2) + r(68, 146, 14, 32, DARK) + r(238, 146, 14, 32, DARK) +
      r(96, 46, 20, 86, SHADE, 2) +
      p('M84 30h106a8 8 0 0 1 8 8v28H84Z', BODY) + r(94, 38, 46, 7, CYAN) +
      r(162, 66, 24, 18, NAVY) + r(169, 84, 10, 12, MID) + p('M174 96v20', null, NAVY, 3) +
      p('M170 100l8 4M170 106l8 4M170 112l8 4') +
      r(146, 116, 56, 16, BLUE, 2) + c(208, 50, 7, SHADE) + p('M208 50l28 16') + c(236, 66, 4, NAVY);
  }

  /* Band saw */
  function bandsaw() {
    return floor() +
      r(58, 136, 204, 18, MID, 2) + r(72, 154, 30, 24, SHADE) + r(218, 154, 30, 24, SHADE) +
      r(96, 108, 128, 28, SHADE, 14) + c(106, 122, 13, MID) + c(214, 122, 13, MID) +
      p('M44 122h52M224 122h52', null, NAVY, 3) +
      p('M70 108V60a26 26 0 0 1 26-26h128a26 26 0 0 1 26 26v48h-28V70a8 8 0 0 0-8-8h-108a8 8 0 0 0-8 8v38Z', BODY) +
      r(108, 42, 104, 8, CYAN) + p('M70 100h180', null, NAVY, 2.6) +
      r(96, 90, 14, 22, NAVY) + r(210, 90, 14, 22, NAVY) +
      r(252, 70, 22, 34, DARK, 3) + c(263, 80, 3, CYAN);
  }

  /* Roller polishing */
  function polish() {
    return floor() +
      r(40, 112, 240, 32, BODY, 4) + r(52, 144, 34, 34, SHADE) + r(234, 144, 34, 34, SHADE) +
      r(40, 66, 30, 46, NAVY, 4) + r(250, 66, 30, 46, NAVY, 4) +
      r(70, 80, 180, 22, SHADE) + p('M70 86h180', null, BODY, 3) +
      c(150, 58, 24, MID) + c(150, 58, 15, BLUE) + c(150, 58, 4, BODY) + r(174, 46, 44, 24, BODY, 4) + r(184, 24, 12, 22, DARK) +
      p('M128 80l-8 8M134 82l-4 10', null, CYAN, 2) +
      r(92, 120, 70, 6, CYAN) + c(230, 128, 6, '#047857') + c(248, 128, 6, '#C0392B');
  }

  /* Shaft grinder */
  function grinder() {
    return floor() +
      r(34, 128, 252, 48, BODY, 4) + r(34, 162, 252, 14, SHADE) +
      r(48, 114, 224, 14, MID, 2) +
      r(56, 82, 34, 32, BODY, 3) + r(230, 86, 30, 28, BODY, 3) +
      r(90, 92, 14, 14, DARK) + r(104, 95, 126, 8, CYAN) +
      c(166, 64, 33, SHADE) + c(166, 64, 24, MID) + c(166, 64, 7, NAVY) +
      p('M128 64a38 38 0 0 1 76 0', null, NAVY, 7) + r(199, 46, 46, 36, BODY, 4) + r(207, 54, 30, 7, CYAN) +
      c(90, 146, 11, SHADE) + p('M90 135v22M79 146h22') + c(226, 146, 11, SHADE) + p('M226 135v22M215 146h22');
  }

  /* Laser marking machine */
  function laser() {
    return floor() +
      r(48, 142, 224, 34, BODY, 4) + r(48, 164, 224, 12, SHADE) + c(248, 153, 5, '#047857') + r(66, 150, 62, 6, CYAN) +
      r(70, 128, 180, 14, MID, 2) +
      r(80, 30, 24, 98, SHADE, 2) + c(92, 92, 9, BODY) + p('M92 92l-16 10') +
      r(80, 30, 138, 34, NAVY, 5) + r(94, 40, 58, 7, CYAN) +
      r(182, 64, 28, 16, BODY) + p('M188 80h16l-3 8h-10Z', DARK) +
      p('M196 88L170 118M196 88l26 30M196 88v30', null, '#C0392B', 1.4) +
      r(156, 116, 80, 12, SHADE, 1) + p('M170 122h6M182 122h10M198 122h6M210 122h12', null, NAVY, 2);
  }

  var groups = [
    { id: 'vmc', name: 'VMC Machines', note: 'Vertical machining centres for plates, blocks and housings.', items: [
      { make: 'Cosmos', name: 'VMC Machine', label: 'Working size', size: '1050 × 610 × 600', unit: 'mm', art: vmc(), photo: 'machine-vmc-ov3.jpg' },
      { make: 'BFW', name: 'VMC Machine', label: 'Working size', size: '500 × 400 × 350', unit: 'mm', art: vmc(), photo: 'machine-vmc-1.jpg' },
      { make: 'BFW', name: 'VMC Machine', label: 'Working size', size: '800 × 500 × 500', unit: 'mm', art: vmc(), photo: 'machine-vmc-0.jpg' },
      { make: 'BFW', name: 'VMC Machine with Rotary', label: 'Working size', size: '1000 × 600 × 500', unit: 'mm', art: vmc(true), photo: 'machine-vmc-ov5.jpg' },
      { make: 'BFW', name: 'VMC Machine', label: 'Working size', size: '3000 × 1500 × 800', unit: 'mm', art: vmcLong(), photo: 'machine-bfw-vmc.png', whole: true }
    ] },
    { id: 'cnc', name: 'CNC Machines', note: 'CNC turning for shafts, bushes, sleeves and flanges.', items: [
      { make: 'LMW', name: 'CNC Machine', label: 'Diameter × length', size: 'Ø165 × 300', unit: 'mm', art: cnc(), photo: 'machine-cnc-3.jpg' },
      { make: 'Lokesh', name: 'CNC Machine', label: 'Diameter × length', size: 'Ø300 × 650', unit: 'mm', art: cnc(), photo: 'machine-cnc-ov0.jpg' },
      { make: 'Batliboi', name: 'CNC Machine', label: 'Diameter × length', size: 'Ø350 × 650', unit: 'mm', art: cnc(), photo: 'machine-vmc-ov1.jpg' }
    ] },
    { id: 'lathe', name: 'Lathe Machines', note: 'Centre lathes for long and general turning work.', items: [
      { make: 'Atul', name: 'Lathe Machine', label: 'Center', size: '10′ 10″', unit: '', art: lathe(), photo: 'machine-lathe-ov4.jpg' },
      { make: 'Assembled', name: 'Lathe Machine', label: 'Center', size: '9′ 10″', unit: '', art: lathe(), photo: 'machine-lathe-ov0.jpg' },
      { make: 'Shiyoni', name: 'Lathe Machine', label: 'Center', size: '7′ 12″', unit: '', art: lathe(), photo: 'machine-lathe-colchester.jpg' },
      { make: 'Sagar', name: 'Lathe Machine', label: 'Center', size: '7′ 10″', unit: '', art: lathe(), photo: 'machine-lathe-ov4.jpg' }
    ] },
    { id: 'drill', name: 'Drilling & Tapping', note: 'Hole drilling and thread tapping.', items: [
      { make: 'Prabhat', name: 'Radial Drill', label: 'Drilling up to', size: '38', unit: 'mm', art: radial(), photo: 'machine-radial-ov3.jpg' },
      { make: 'Prashant', name: 'Drill Machine', label: 'Drilling up to', size: '25', unit: 'mm', art: pillar(), photo: 'machine-pillar.jpg' },
      { make: '', name: 'Tapping Machine', label: 'Operation', size: 'Thread tapping', unit: '', art: tapping(), photo: 'machine-tapping.jpg', whole: true }
    ] },
    { id: 'finish', name: 'Cutting, Finishing & Marking', note: 'Bar cutting, polishing, grinding and part marking.', items: [
      { make: 'Sagar', name: 'Band Saw', label: 'Cutting up to', size: 'Ø200', unit: 'mm', art: bandsaw(), photo: 'machine-bandsaw-ov5.jpg' },
      { make: 'Shakti', name: 'Roller Polishing', label: 'Size', size: '150 × 600', unit: 'mm', art: polish(), photo: '' },
      { make: 'Sunner India', name: 'Shaft Grinder', label: 'Operation', size: 'Shaft grinding', unit: '', art: grinder(), photo: 'machine-grinder-ov1.jpg' },
      { make: '', name: 'Laser Number Marking', label: 'Laser power', size: '20', unit: 'W', art: laser(), photo: '' }
    ] }
  ];

  function card(m) {
    var title = (m.make ? m.make + ' ' : '') + m.name;
    var picture = m.photo
      ? '<img src="' + m.photo + '" alt="' + title + '" loading="lazy" />'
      : '<svg viewBox="0 0 320 196" role="img" aria-label="Drawing of a ' + m.name.toLowerCase() + '">' + m.art + '</svg>';
    return '<li class="ml-card">' +
      '<div class="ml-pic' + (m.whole ? ' ml-pic-whole' : '') + '">' + picture + '</div>' +
      '<div class="ml-name">' +
        (m.make ? '<span class="ml-make">' + m.make + '</span>' : '') +
        '<h4>' + m.name + '</h4>' +
      '</div>' +
      '<div class="ml-spec">' +
        '<span class="ml-label">' + m.label + '</span>' +
        '<span class="ml-size">' + m.size + (m.unit ? ' <small>' + m.unit + '</small>' : '') + '</span>' +
      '</div>' +
    '</li>';
  }

  var tabs = document.getElementById('ml-tabs');
  var list = document.getElementById('ml-groups');
  if (!tabs || !list) return;

  var total = groups.reduce(function (n, g) { return n + g.items.length; }, 0);

  tabs.innerHTML = [{ id: 'all', name: 'All Machines', items: { length: total } }].concat(groups).map(function (g, i) {
    return '<button type="button" class="ml-tab" data-group="' + g.id + '" aria-pressed="' + (i === 0) + '">' +
      g.name + ' <b>' + g.items.length + '</b></button>';
  }).join('');

  list.innerHTML = groups.map(function (g) {
    return '<div class="ml-group" data-group="' + g.id + '">' +
      '<div class="ml-panel"><div class="ml-panel-inner">' +
        '<span class="ml-count">' + (g.items.length < 10 ? '0' : '') + g.items.length + '</span>' +
        '<h3>' + g.name + '</h3>' +
        '<p>' + g.note + '</p>' +
      '</div></div>' +
      '<ul class="ml-cards' + (g.items.length === 4 ? ' ml-cards-4' : '') + '">' + g.items.map(card).join('') + '</ul>' +
    '</div>';
  }).join('');

  tabs.addEventListener('click', function (e) {
    var btn = e.target.closest('.ml-tab');
    if (!btn) return;
    var want = btn.getAttribute('data-group');
    tabs.querySelectorAll('.ml-tab').forEach(function (b) { b.setAttribute('aria-pressed', b === btn); });
    list.querySelectorAll('.ml-group').forEach(function (el) {
      el.hidden = want !== 'all' && el.getAttribute('data-group') !== want;
    });
  });
})();
