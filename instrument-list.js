/* Measuring instruments on facilities.html. Cards share the machine list styles (machine-list.css).
   TO ADD A REAL PHOTO: save it in this folder and put its file name in the photo field. */
(function () {
  var NAVY = '#041638', BLUE = '#0066B3', CYAN = '#009FE3', BODY = '#FFFFFF', SHADE = '#D5DEE9', MID = '#9AABC0', DARK = '#3D506E';
  var S = ' stroke="' + NAVY + '" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"';
  function r(x, y, w, h, fill, rx) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx || 0) + '" fill="' + fill + '"' + S + '/>'; }
  function c(x, y, rad, fill) { return '<circle cx="' + x + '" cy="' + y + '" r="' + rad + '" fill="' + fill + '"' + S + '/>'; }
  function p(d, fill) { return '<path d="' + d + '" fill="' + (fill || 'none') + '"' + S + '/>'; }
  function floor() { return '<ellipse cx="160" cy="180" rx="110" ry="6" fill="' + NAVY + '" opacity="0.12"/>'; }
  function dial(x, y, rad) { return c(x, y, rad, SHADE) + c(x, y, rad - 7, BODY) + p('M' + x + ' ' + y + 'l' + (rad * 0.4) + ' ' + (-rad * 0.45)) + c(x, y, 2.5, NAVY); }

  var bore = floor() + dial(160, 42, 30) + r(154, 72, 12, 16, MID) + r(148, 88, 24, 42, DARK, 4) + r(155, 130, 10, 32, SHADE) +
    r(146, 160, 28, 12, CYAN, 3) + p('M146 166h-12M174 166h12');
  var height = floor() + r(96, 160, 128, 18, DARK, 4) + r(128, 20, 14, 140, SHADE) + r(170, 20, 8, 140, MID) + r(124, 14, 58, 10, NAVY, 3) +
    p('M131 36h8M131 50h8M131 64h8M131 78h8M131 92h8M131 106h8M131 120h8M131 134h8') +
    r(118, 70, 68, 34, BODY, 4) + r(126, 77, 36, 14, CYAN, 2) + c(196, 87, 9, SHADE) + p('M186 96h50l14 10h-64Z', BLUE);
  var dialVernier = floor() + r(34, 92, 252, 24, SHADE, 2) +
    p('M70 92v-4M90 92v8M110 92v8M230 92v8M250 92v8M270 92v8') +
    p('M34 92V44l22 26v22Z', MID) + p('M34 116v56l22-36v-20Z', MID) +
    p('M92 92V66L74 46v46Z', MID) + p('M92 116v34l-28 22v-56Z', MID) +
    r(92, 80, 100, 46, BODY, 4) + dial(146, 103, 30) + c(200, 126, 8, SHADE);
  var ring = floor() + c(122, 100, 62, MID) + c(122, 100, 46, SHADE) + c(122, 100, 24, BODY) + r(106, 44, 32, 9, CYAN, 2) +
    c(228, 124, 42, MID) + c(228, 124, 30, SHADE) + c(228, 124, 15, BODY) + r(218, 87, 20, 7, BLUE, 2);
  var table = floor() + p('M44 84l48-30h184l-48 30Z', SHADE) + r(44, 84, 184, 30, DARK) + p('M228 84l48-30v30l-48 30Z', MID) +
    r(56, 114, 14, 62, MID) + r(206, 114, 14, 62, MID) + r(250, 92, 12, 68, SHADE) + r(70, 146, 136, 10, BLUE) +
    r(136, 50, 40, 22, BODY, 3) + r(150, 36, 12, 14, CYAN);
  var height2d = floor() + r(92, 154, 136, 24, BODY, 5) + r(104, 162, 50, 8, CYAN) + r(116, 22, 26, 132, SHADE, 4) + r(112, 14, 34, 12, NAVY, 3) +
    r(142, 66, 30, 36, DARK, 3) + p('M172 84h34v16', 'none') + c(206, 108, 8, '#C0392B') +
    r(176, 24, 82, 44, NAVY, 5) + r(183, 30, 68, 32, CYAN, 2) + p('M142 46h34');

  function it(name, make, label, size, unit, art, photo) { return { name: name, make: make, label: label, size: size, unit: unit, art: art, photo: photo || '' }; }
  var items = [
    it('Bore Gauge', 'Yamayo', 'Range', '6 – 12', 'mm', bore, 'instrument-bore-yamayo.jpg'),
    it('Bore Gauge', 'Yamayo', 'Range', '18 – 35', 'mm', bore, 'instrument-bore-yamayo.jpg'),
    it('Bore Gauge', 'Yamayo', 'Range', '35 – 60', 'mm', bore, 'instrument-bore-yamayo.jpg'),
    it('Bore Gauge', 'Mitutoyo', 'Range', '50 – 150', 'mm', bore, 'instrument-bore-mitutoyo.jpg'),
    it('Bore Gauge', 'Yamayo', 'Range', '150 – 250', 'mm', bore, 'instrument-bore-yamayo.jpg'),
    it('Height Gauge', 'Yamayo', 'Range', '0 – 600', 'mm', height, 'instrument-height.jpg'),
    it('Micrometer', 'Yamayo', 'Range', '0 – 300', 'mm', '', 'instrument-micrometer.jpg'),
    it('Vernier Caliper', 'Aerospace', 'Range', '0 – 450', 'mm', '', 'instrument-vernier.jpg'),
    it('Dial Vernier', 'Mitutoyo', 'Range · 5 nos.', '0 – 300', 'mm', dialVernier, 'instrument-dial-caliper.jpg'),
    it('Dial Indicator', 'Mitutoyo', 'Range · 2 nos.', '10', 'mm', '', 'instrument-indicator.jpg'),
    it('Ring Gauge', 'Baker', 'Range', '3 to 30', 'mm', ring, 'instrument-ring.jpg'),
    it('Thread Plug Gauge', 'Baker', 'Range', '3 to 12', 'mm', '', 'instrument-thread-plug.jpg'),
    it('Plain Plug Gauge', 'Advance', 'Range', '3 to 35', 'mm', '', 'instrument-plain-plug.jpg'),
    it('Surface Table', 'Micro Flat', 'Table size', '1700 × 1500', 'mm', table, 'instrument-table.jpg'),
    it('2D Height Gauge', 'Innovative', 'Model', 'HM1025', '', height2d, 'instrument-height-2d.jpg')
  ];

  var list = document.getElementById('instrument-list');
  if (!list) return;
  list.innerHTML = items.map(function (m) {
    var picture = m.photo
      ? '<img src="' + m.photo + '" alt="' + m.name + '" loading="lazy" />'
      : '<svg viewBox="0 0 320 196" role="img" aria-label="Drawing of a ' + m.name.toLowerCase() + '">' + m.art + '</svg>';
    return '<li class="ml-card"><div class="ml-pic' + (m.photo ? ' ml-pic-tool' : '') + '">' + picture + '</div>' +
      '<div class="ml-name"><span class="ml-make">' + m.make + '</span><h4>' + m.name + '</h4></div>' +
      '<div class="ml-spec"><span class="ml-label">' + m.label + '</span>' +
      '<span class="ml-size">' + m.size + (m.unit ? ' <small>' + m.unit + '</small>' : '') + '</span></div></li>';
  }).join('');
})();
