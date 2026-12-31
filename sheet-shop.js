/* Sheet metal machines, shown on facilities.html and sheet-metal.html.
   Edit the figures here and both pages change.
   Photos are the makers' product photos. To use your own, save it in this folder
   and put its file name in the photo field. */
(function () {
  var box = document.getElementById('sheet-shop');
  if (!box) return;

  /* bed: [length, width] in mm */
  var lasers = [
    { kw: '1.5', make: 'Sigma Mechotronics', photo: 'machine-laser-sigma.jpg', bed: [3150, 1500], cuts: [['Mild steel (MS)', 12], ['Stainless steel (SS)', 6]] },
    { kw: '3', make: 'CES', photo: 'machine-laser-ces.jpg', bed: [6300, 2000], cuts: [['Mild steel (MS)', 16], ['Stainless steel (SS)', 10]] },
    { kw: '12', make: 'SIL (Suresh Indu Lasers)', photo: 'machine-laser-sil.jpg', bed: [13150, 3050], cuts: [['Mild steel (MS)', 36], ['Stainless steel (SS)', 20], ['Aluminium', 20]] }
  ];

  var others = [
    {
      kind: 'Waterjet Cutting Machine', make: 'Innovative', figure: '60,000', unit: 'PSI',
      photo: 'machine-waterjet-innovative.jpg', alt: 'Innovative waterjet cutting machine',
      facts: [['Table size', '2000 × 4000 mm'], ['Cutting thickness', '12 to 120 mm']]
    },
    {
      kind: 'Bending Machine (Press Brake)', make: 'Hindustan Hydraulics', figure: '260', unit: 'Ton',
      photo: 'machine-press-brake-hindustan.jpg', alt: 'Hindustan Hydraulics press brake',
      facts: [['1 mm to 6 mm thick', 'Up to 4 m length'], ['8 mm to 10 mm thick', 'Up to 2.5 m length']]
    }
  ];

  var longest = 13150, widest = 3050, thickest = 36;

  function laserCard(m) {
    return '<li class="ss-card">' +
      '<div class="ss-head">' +
        '<span class="ss-kw">' + m.kw + '<small>kW</small></span>' +
        '<span class="ss-make"><span>Make</span>' + m.make + '</span>' +
      '</div>' +
      '<div class="ss-machine"><img src="' + m.photo + '" alt="' + m.make + ' laser cutting machine" loading="lazy" /></div>' +
      '<div class="ss-bed">' +
        '<span class="ss-label">Bed size</span>' +
        '<span class="ss-size">' + m.bed[0] + ' &times; ' + m.bed[1] + ' <small>mm</small></span>' +
        '<div class="ss-floor" aria-hidden="true"><i style="width:' + (m.bed[0] / longest * 100).toFixed(1) + '%;height:' + (m.bed[1] / widest * 100).toFixed(1) + '%"></i></div>' +
      '</div>' +
      '<div class="ss-cuts">' +
        '<span class="ss-label">Cutting thickness</span>' +
        m.cuts.map(function (c) {
          return '<div class="ss-cut"><span>' + c[0] + '</span><b>0.5 to ' + c[1] + ' mm</b>' +
            '<div class="ss-bar" aria-hidden="true"><i style="width:' + (c[1] / thickest * 100).toFixed(1) + '%"></i></div></div>';
        }).join('') +
      '</div>' +
    '</li>';
  }

  function feature(m) {
    return '<article class="ss-feature">' +
      '<div class="ss-photo"><img src="' + m.photo + '" alt="' + m.alt + '" loading="lazy" /></div>' +
      '<div class="ss-info">' +
        '<h3>' + m.kind + '</h3>' +
        '<span class="ss-big">' + m.figure + ' <small>' + m.unit + '</small></span>' +
        '<span class="ss-by">Make: <b>' + m.make + '</b></span>' +
        '<dl>' + m.facts.map(function (f) { return '<div><dt>' + f[0] + '</dt><dd>' + f[1] + '</dd></div>'; }).join('') + '</dl>' +
      '</div>' +
    '</article>';
  }

  box.innerHTML =
    '<h3 class="ss-title">Laser Cutting Machines</h3>' +
    '<ul class="ss-cards">' + lasers.map(laserCard).join('') + '</ul>' +
    '<h3 class="ss-title ss-title-next">Waterjet &amp; Bending Machines</h3>' +
    '<div class="ss-features">' + others.map(feature).join('') + '</div>' +
    '<p class="ss-note">Bed outlines are drawn to scale with each other. Machine photos are from the makers and may show a different model or size.</p>';
})();
